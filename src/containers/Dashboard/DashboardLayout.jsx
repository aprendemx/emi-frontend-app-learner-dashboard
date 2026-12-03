// DashboardLayout.jsx
import React, { useContext, useState } from 'react';
import PropTypes from 'prop-types';
import { Container, Col } from '@openedx/paragon';
import { AppContext } from '@edx/frontend-platform/react';
import { useIntl } from '@edx/frontend-platform/i18n';

import bannerClassroom from 'assets/banner_classroom.jpg';
import avatarIcon from 'assets/avatar.svg';
import EMIlogo from 'assets/EMI_logo.png';
import Certificates from './Certificates';
import coursesPanelMessages from 'containers/CoursesPanel/messages';
import messages from './messages';
import './index.scss';

export const columnConfig = {
  courseList: { xs: { span: 12 }, sm: { span: 12 }, md: { span: 12 }, lg: { span: 12 }, xl: { span: 12 } },
};

export const DashboardLayout = ({ children }) => {
  const { authenticatedUser } = useContext(AppContext) || {};
  const [activeTab, setActiveTab] = useState('my-courses');
  const { formatMessage } = useIntl();

  const tabs = [
    { id: 'my-courses', label: formatMessage(coursesPanelMessages.myCourses) },
    { id: 'certificates', label: formatMessage(messages.tabCertificates) },
  ];

  return (
    <div>
      {/* BANNER SUPERIOR */}
      <div
        className="dashboard-banner-bg"
        style={{ '--banner-bg-url': `url(${bannerClassroom})` }}
      >
        <img src={EMIlogo} alt="EMI Logo" className="dashboard-logo" />

        {authenticatedUser && (
          <div className="user-info-banner">
            <img src={avatarIcon} alt="Avatar" className="user-avatar" />
            <div className="user-text">
              <div className="user-name">
                {authenticatedUser.full_name || authenticatedUser.username}
              </div>
              <div className="user-email">{authenticatedUser.email}</div>
            </div>
          </div>
        )}
      </div>

      <Container fluid size="xl" className="dashboard-content-container">
        {/* TABS */}
        <nav className="dashboard-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`dashboard-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* CONTENIDO SEGÚN TAB ACTIVA */}
        {activeTab === 'my-courses' && (
          <Col {...columnConfig.courseList} className="course-list-column">
            {children}
          </Col>
        )}

        {activeTab === 'certificates' && (
          <Col {...columnConfig.courseList} className="course-list-column">
            <Certificates />
          </Col>
        )}
      </Container>
    </div>
  );
};

DashboardLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default DashboardLayout;
