import React, { useState,useEffect } from 'react';
import { fetchUnsplashImage } from './unsplash'; // adjust path as needed

import { 
  Typography, 
  Button, 
  Card, 
  Carousel, 
  Input,
  Avatar,
  Badge,
  Progress,
  Tabs,
  List,
  Image,
  Divider,
  Steps,
  Alert,
  FloatButton,
  Spin,
  
} from 'antd';
import { HomeOutlined, UserOutlined, CalendarOutlined, HistoryOutlined, SearchOutlined, PlusOutlined, MenuOutlined, HeartOutlined, StarOutlined, BellOutlined, SettingOutlined, BookOutlined, ShareAltOutlined, EditOutlined, DeleteOutlined, CheckOutlined, CloseOutlined, ArrowLeftOutlined, ArrowRightOutlined, CameraOutlined, LeftOutlined, RightOutlined, LoadingOutlined, ClockCircleOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

// Icon mapping
const iconMap = {
  'home': HomeOutlined,
  'user': UserOutlined,
  'calendar': CalendarOutlined,
  'history': HistoryOutlined,
  'search': SearchOutlined,
  'plus': PlusOutlined,
  'menu': MenuOutlined,
  'heart': HeartOutlined,
  'star': StarOutlined,
  'bell': BellOutlined,
  'settings': SettingOutlined,
  'bookmark': BookOutlined,
  'share': ShareAltOutlined,
  'edit': EditOutlined,
  'delete': DeleteOutlined,
  'check': CheckOutlined,
  'close': CloseOutlined,
  'arrow-left': ArrowLeftOutlined,
  'arrow-right': ArrowRightOutlined,
  'camera': CameraOutlined
};

const MobileWireframeParser = ({ wireframeData, isDarkMode = false, screenIndex = 0, isLoading = false, isWaiting = false, waitingTime = 0, showAsGenerated = false }) => {
  // Show loading state for currently generating screen
  if (isLoading && !showAsGenerated) {
    return (
      <div style={{
        width: '280px',
        height: '500px',
        background: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Spin
            indicator={<LoadingOutlined style={{ fontSize: 40, color: '#1890ff' }} Spin />}
          />
          <div style={{
            marginTop: '16px',
            color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
            fontSize: '14px'
          }}>
            Generating Screen {screenIndex + 1}...
          </div>
        </div>

      </div>
    );
  }

  // Show waiting state for next screen
  if (isWaiting) {
    return (
      <div style={{
        width: '280px',
        height: '500px',
        background: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        border: isDarkMode ? '2px dashed #52c41a' : '2px dashed #52c41a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: `conic-gradient(#52c41a ${(15 - waitingTime) * 24}deg, rgba(82, 196, 26, 0.2) 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            margin: '0 auto 16px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: isDarkMode ? '#1e1e1e' : '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '600',
              color: '#52c41a'
            }}>
              {waitingTime}
            </div>
          </div>
          <div style={{
            color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
            fontSize: '12px'
          }}>
            Next screen in {waitingTime}s
          </div>
          <div style={{
            color: isDarkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)',
            fontSize: '10px',
            marginTop: '4px'
          }}>
            Screen {screenIndex + 1}
          </div>
        </div>
      </div>
    );
  }

  if (!wireframeData || !wireframeData.screens || wireframeData.screens.length === 0) {
    return (
      <div style={{
        width: '280px',
        height: '500px',
        background: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
        borderRadius: '20px',
        border: isDarkMode ? '2px dashed rgba(255,255,255,0.15)' : '2px dashed rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            fontSize: '20px',
            color: isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
            fontWeight: '600'
          }}>
            {screenIndex + 1}
          </div>
          <Text style={{
            color: isDarkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
            fontSize: '14px'
          }}>
            Screen {screenIndex + 1}
          </Text>
        </div>
      </div>
    );
  }

  const screen = wireframeData.screens[0];
  const theme = wireframeData.app?.theme || {};

  // Helper function to safely convert any value to string
  const safeToString = (value) => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  };

  // Helper function to safely process data properties
  const getSafeDataProperties = (dataProperties) => {
    const safe = {};
    Object.keys(dataProperties).forEach(key => {
      const value = dataProperties[key];
      if (Array.isArray(value)) {
        // Handle arrays by mapping each item to safe string
        safe[key] = value.map(item =>
          typeof item === 'object' ? item : safeToString(item)
        );
      } else {
        safe[key] = safeToString(value);
      }
    });
    return safe;
  };

  // Component renderer based on type
  const renderComponent = (component, index) => {
    const { type, dataProperties = {}, designProperties = {} } = component;
    const IconComponent = iconMap[dataProperties.icon] || null;

    // Get safe data properties
    const safeData = getSafeDataProperties(dataProperties);

    const baseStyle = {
      backgroundColor: designProperties.backgroundColor || theme.surface || '#ffffff',
      color: designProperties.textColor || theme.text || '#262626',
      borderRadius: designProperties.borderRadius || 0,
      padding: designProperties.padding || 0,
      margin: designProperties.margin || 0,
      height: designProperties.height || 'auto',
      width: designProperties.width || '100%',
      ...(!designProperties.bordered && { border: 'none' })
    };

    switch (type) {
      case 'Header':
        return (
          <div
            key={component.id || index}
            style={{
              ...baseStyle,
              display: 'flex',
              alignItems: 'center',
              justifyContent: designProperties.alignment || 'center',
              padding: '8px 12px',
              fontSize: '12px',
              boxShadow: designProperties.elevation > 0 ? `0 ${designProperties.elevation}px ${designProperties.elevation * 2}px rgba(0,0,0,0.1)` : 'none'
            }}
          >
            {designProperties.hasBack && (
              <ArrowLeftOutlined style={{ marginRight: '8px', fontSize: '12px' }} />
            )}
            <div style={{ flex: 1, textAlign: designProperties.alignment || 'center' }}>
              <Title
                level={5}
                style={{
                  margin: 0,
                  color: designProperties.textColor || '#fff',
                  fontSize: '12px'
                }}
              >
                {safeData.title || 'Header'}
              </Title>
              {safeData.subtitle && (
                <Text style={{
                  color: designProperties.textColor || '#fff',
                  opacity: 0.8,
                  fontSize: '10px'
                }}>
                  {safeData.subtitle}
                </Text>
              )}
            </div>
            {designProperties.hasMenu && (
              <MenuOutlined style={{ fontSize: '12px' }} />
            )}
          </div>
        );

      case 'Button':
        return (
          <div key={component.id || index} style={{ padding: '4px 8px' }}>
            <Button
              type={designProperties.variant === 'solid' ? 'primary' : 'default'}
              size="small"
              block={designProperties.full}
              disabled={designProperties.disabled}
              icon={IconComponent ? <IconComponent style={{ fontSize: '10px' }} /> : null}
              style={{
                ...baseStyle,
                borderRadius: designProperties.borderRadius || '4px',
                height: '24px',
                fontSize: '10px',
                fontWeight: '500'
              }}
            >
              {safeData.text || 'Button'}
            </Button>
          </div>
        );

case 'Card': {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    const loadImage = async () => {
      const fetchedUrl = await fetchUnsplashImage(dataProperties.title || dataProperties.subtitle);
      setImageUrl(fetchedUrl);
    };
    loadImage();
  }, [dataProperties.title, dataProperties.subtitle]);

  return (
    <div key={component.id || index} style={{ padding: designProperties.margin || 8 }}>
      <Card
        size="small"
        style={{
          ...baseStyle,
          backgroundColor: designProperties.backgroundColor || '#fff',
          borderColor: designProperties.borderColor,
          borderRadius: designProperties.borderRadius || 8,
          boxShadow:
            designProperties.elevation > 0
              ? `0 ${designProperties.elevation}px ${designProperties.elevation * 2}px rgba(0,0,0,0.1)`
              : 'none',
          overflow: 'hidden', // Ensures image and content are contained inside borderRadius
        }}
        bodyStyle={{
          padding: designProperties.padding || 8,
        }}
        hoverable={designProperties.hoverable}
        bordered={designProperties.bordered !== false}
      >
        {/* Image as header */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="card visual"
            style={{
              width: '100%',
              height: 120,
              objectFit: 'cover',
              display: 'block',
              borderBottom: '1px solid #f0f0f0'
            }}
          />
        )}

        {/* Text content */}
        <div style={{ marginTop: 8 }}>
          {dataProperties.title && (
            <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>
              {dataProperties.title}
            </div>
          )}
          {dataProperties.subtitle && (
            <div style={{ fontSize: '10px', color: '#888', marginBottom: '4px' }}>
              {dataProperties.subtitle}
            </div>
          )}
          {dataProperties.description && (
            <div style={{ color: designProperties.textColor || '#666', fontSize: '9px' }}>
              {dataProperties.description}
            </div>
          )}
        </div>

        {/* CTA icon */}
        {dataProperties.cta === 'navigate' && (
          <div style={{ marginTop: 8, textAlign: 'right' }}>
            <ArrowRightOutlined style={{ color: theme.primary || '#1890ff', fontSize: '12px' }} />
          </div>
        )}
      </Card>
    </div>
  );
}

case 'SearchBar': {
  const { placeholder, icon } = dataProperties;
  const {
    backgroundColor,
    textColor,
    borderRadius,
    padding,
    margin
  } = designProperties;

const wrapperStyle = {
  position: 'relative',
  marginTop: margin?.top || 8,
  marginBottom: margin?.bottom || 8,  // add bottom spacing
  marginLeft: margin?.left || 16,
  marginRight: margin?.right || 16,
  maxWidth: '100%',                  // prevent overflow
};

const inputStyle = {
  backgroundColor: backgroundColor || '#fff',
  color: textColor || '#000',
  borderRadius: borderRadius || 8,
  padding: padding || 8,
  paddingLeft: icon ? 32 : padding || 8,
  border: '1px solid #d9d9d9',
  width: '100%',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
};

  const iconStyle = {
    position: 'absolute',
    left: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    color: textColor || '#000',
    fontSize: 16,
  };

  const IconComponent = icon === 'search' ? SearchOutlined : null;

  return (
    <div key={component.id || index} style={wrapperStyle}>
      {IconComponent && <IconComponent style={iconStyle} />}
      <input
        type="text"
        placeholder={placeholder || 'Search'}
        style={inputStyle}
      />
    </div>
  );
}


case 'Progress': {
  const { percent = 0, status = 'normal' } = dataProperties;
  const { strokeColor = '#1890ff', size = 'default', type = 'line' } = designProperties;

  return (
    <div key={component.id || index} style={{ padding: '8px 12px' }}>
      <Progress
        percent={percent}
        status={status}          // 'success', 'exception', 'normal', 'active'
        strokeColor={strokeColor}
        size={size}              // 'small' or 'default'
        type={type}              // 'line', 'circle', or 'dashboard'
        showInfo
      />
    </div>
  );
}

case 'Steps': {
  const { steps = [], current = 0 } = dataProperties;
  const { direction = 'horizontal', size = 'default' } = designProperties;

  return (
    <div key={component.id || index} style={{ padding: '8px 12px' }}>
      <Steps
        current={current}
        direction={direction}
        size={size}
        responsive
      >
        {steps.map((step, idx) => (
          <Step
            key={idx}
            title={step.title}
            description={step.description}
            status={step.status}
          />
        ))}
      </Steps>
    </div>
  );
}


case 'Carousel':
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [carouselItems, setCarouselItems] = useState([]);

  useEffect(() => {
    const loadImages = async () => {
      const updatedItems = await Promise.all(
        dataProperties.images.map(async (item) => {
          const imageSrc = await fetchUnsplashImage(item.caption); // Always fetch from Unsplash
          return {
            ...item,
            src: imageSrc
          };
        })
      );
      setCarouselItems(updatedItems);
      setImagesLoaded(true);
    };

    loadImages();
  }, [dataProperties.images]);

  if (!imagesLoaded) return <div>Loading carousel...</div>;

  return (
    <Carousel
      key={component.id || index}
      autoplay={dataProperties.autoplay}
      dots={dataProperties.dots}
      dotPosition={designProperties.dotPosition}
      style={{
        ...baseStyle,
        width: designProperties.width || '100%',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    >
      {carouselItems.map((item, idx) => (
        <div key={idx}>
          <div
            style={{
              height: designProperties.height || 200,
              backgroundImage: `url(${item.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              padding: '20px',
              textAlign: 'center'
            }}
          >
            <div style={{ backgroundColor: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '8px' }}>
              <Title level={4} style={{ color: '#fff', margin: '0 0 8px 0' }}>
                {item.alt}
              </Title>
              <Text style={{ color: '#fff', fontSize: '14px' }}>
                {item.caption}
              </Text>
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );

      case 'Input':
        return (
          <div key={component.id || index} style={{ padding: '4px 8px' }}>
            {safeData.label && (
              <div style={{
                marginBottom: '2px',
                fontSize: '8px',
                fontWeight: '500',
                color: isDarkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)'
              }}>
                {safeData.label}
              </div>
            )}
            <Input
              size="small"
              placeholder={safeData.placeholder || ''}
              style={{
                ...baseStyle,
                height: '20px',
                fontSize: '8px'
              }}
            />
          </div>
        );

      case 'Text':
        return (
          <div
            key={component.id || index}
            style={{
              ...baseStyle,
              fontSize: '8px',
              fontWeight: designProperties.fontWeight || 'normal',
              textAlign: designProperties.alignment || 'left',
              lineHeight: 1.4,
              padding: '4px 8px'
            }}
          >
            {safeData.content || 'Text content'}
          </div>
        );
case 'List': {
  const [listWithImages, setListWithImages] = useState([]);

  useEffect(() => {
    const loadListImages = async () => {
      const items = Array.isArray(dataProperties.items) ? dataProperties.items : [];

      const updated = await Promise.all(
        items.map(async (item) => {
          const imageUrl = await fetchUnsplashImage(item.title || item.subtitle || 'list');
          return {
            ...item,
            image: imageUrl
          };
        })
      );

      setListWithImages(updated);
    };

    loadListImages();
  }, [dataProperties.items]);

  const maxItems = dataProperties.maxItems || 3;

  return (
    <div key={component.id || index} style={{ padding: '12px 16px' }}>
      {listWithImages.length === 0 ? (
        <Text style={{ fontSize: '8px', color: '#999' }}>
          {dataProperties.emptyText || 'No items available'}
        </Text>
      ) : (
        <List
          size="small"
          style={{ ...baseStyle, fontSize: '8px' }}
          dataSource={listWithImages.slice(0, maxItems)}
          renderItem={(item, idx) => (
            <List.Item
              key={item.id || idx}
              style={{
                padding: '8px 0',
                borderBottom: `1px solid ${designProperties.dividerColor || '#f0f0f0'}`,
                fontSize: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: 40,
                    height: 40,
                    objectFit: 'cover',
                    borderRadius: 6
                  }}
                />
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', fontWeight: 500 }}>
                  {item.title || 'Untitled'}
                </div>
                {item.subtitle && (
                  <div style={{ fontSize: '8px', color: '#888' }}>
                    {item.subtitle}
                  </div>
                )}
              </div>
            </List.Item>
          )}
        />
      )}
    </div>
  );
}


case 'Fab': {
  const handleClick = () => {
    if (dataProperties.action === 'navigate') {
      // implement navigation logic
      console.log('FAB navigate action triggered');
    } else if (dataProperties.action === 'scrollTop') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Add more actions if needed
  };

  const positionStyleMap = {
    'bottom-right': { bottom: '16px', right: '16px' },
    'bottom-left': { bottom: '16px', left: '16px' },
    'top-right': { top: '16px', right: '16px' },
    'top-left': { top: '16px', left: '16px' },
  };

  const positionStyle = positionStyleMap[designProperties.position] || positionStyleMap['bottom-right'];

  return (
    <Button
      key={component.id || index}
      type="primary"
      shape="circle"
      icon={IconComponent ? <IconComponent style={{ fontSize: '16px' }} /> : '+'}
      onClick={handleClick}
      style={{
        position: 'fixed',
        zIndex: 1000,
        backgroundColor: designProperties.backgroundColor || '#1890ff',
        color: designProperties.textColor || '#fff',
        ...positionStyle,
      }}
    />
  );
}


      case 'Divider':
        return (
          <Divider
            key={component.id || index}
            style={{
              margin: '4px 8px',
              borderColor: designProperties.borderColor || theme.border
            }}
          />
        );

      default:
        return (
          <div
            key={component.id || index}
            style={{
              ...baseStyle,
              padding: '8px',
              border: '1px dashed #ccc',
              textAlign: 'center',
              color: '#666',
              fontSize: '8px',
              margin: '4px 8px'
            }}
          >
            <Text style={{ fontSize: '8px' }}>{type}</Text>
          </div>
        );
    }
  };

  return (
    <div style={{
      width: '280px',
      height: '500px',
      background: theme.background || '#f5f5f5',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      border: '6px solid #333',
      position: 'relative'
    }}>
      {/* Mobile Status Bar */}
      <div style={{
        height: '16px',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 8px',
        fontSize: '8px',
        color: '#fff'
      }}>
        <span>9:41</span>
        <span>•••• WiFi 100%</span>
      </div>

      {/* Screen Content */}
      <div style={{
        background: theme.background || '#f5f5f5',
        height: 'calc(500px - 60px)',
        overflow: 'auto'
      }}>
        <div>
          {screen.components?.map((component, index) =>
            renderComponent(component, index)
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      {wireframeData.app?.nav?.type === 'tabs' && (
        <div style={{
          height: '44px',
          background: '#fff',
          borderTop: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '4px 0'
        }}>
          {wireframeData.app.nav.items?.slice(0, 5).map((item, index) => {
            const IconComponent = iconMap[item.icon] || HomeOutlined;
            const isActive = item.screen === screen.name;

            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  color: isActive ? (theme.primary || '#1890ff') : '#999',
                  cursor: 'pointer'
                }}
              >
                <IconComponent style={{ fontSize: '12px' }} />
                <span style={{ fontSize: '6px' }}>{safeToString(item.name)}</span>
              </div>
            );
          })}
        </div>
      )}

      <div style={{
        position: 'absolute',
        bottom: '48px',
        left: '8px',
        right: '8px',
        background: 'rgba(0,0,0,0.8)',
        color: '#fff',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '8px',
        textAlign: 'center'
      }}>
        <div><strong>Screen {screenIndex + 1}: {safeToString(screen.title)}</strong></div>
        <div>{screen.components?.length || 0} components</div>
      </div>
    </div>
  );
};

const HorizontalWireframeFlow = ({
  wireframeScreens,
  totalScreens,
  currentGeneratingIndex,
  isDarkMode,
  isLoading,
  isWaitingBetweenRequests,
  waitingCountdown
}) => {
  return (
    <div style={{
      width: '100%',
      overflowX: 'auto',
      overflowY: 'hidden',
      paddingBottom: '20px'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '30px',
        padding: '20px',
        minWidth: 'fit-content'
      }}>
        {Array.from({ length: totalScreens }, (_, index) => {
          const hasScreen = index < wireframeScreens.length;
          const isCurrentlyGenerating = index === currentGeneratingIndex && isLoading && !isWaitingBetweenRequests;
          const isWaitingForThisScreen = index === currentGeneratingIndex + 1 && isWaitingBetweenRequests;

          return (
            <React.Fragment key={index}>
              {/* Screen Display */}
              <div style={{
                position: 'relative',
                flexShrink: 0
              }}>
                {hasScreen ? (
                  <MobileWireframeParser
                    wireframeData={wireframeScreens[index]}
                    isDarkMode={isDarkMode}
                    screenIndex={index}
                    isLoading={false}
                  />
                ) : isCurrentlyGenerating ? (
                  <MobileWireframeParser
                    wireframeData={null}
                    isDarkMode={isDarkMode}
                    screenIndex={index}
                    isLoading={true}
                  />
                ) : isWaitingForThisScreen ? (
                  <MobileWireframeParser
                    wireframeData={null}
                    isDarkMode={isDarkMode}
                    screenIndex={index}
                    isLoading={false}
                    isWaiting={true}
                    waitingTime={waitingCountdown}
                  />
                ) : (
                  // Placeholder for upcoming screens
                  <div style={{
                    width: '280px',
                    height: '500px',
                    borderRadius: '20px',
                    border: isDarkMode ? '2px dashed rgba(255,255,255,0.15)' : '2px dashed rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px',
                        fontSize: '20px',
                        color: isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
                        fontWeight: '600'
                      }}>
                        {index + 1}
                      </div>
                      <Text style={{
                        color: isDarkMode ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
                        fontSize: '14px'
                      }}>
                        Screen {index + 1}
                      </Text>
                    </div>
                  </div>
                )}

                {/* Waiting Status Badge */}
                {isWaitingForThisScreen && (
                  <div style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#52c41a',
                    color: '#fff',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 12px rgba(82, 196, 26, 0.3)'
                  }}>
                    Next in {waitingCountdown}s
                  </div>
                )}
              </div>

              {/* Arrow between screens */}
              {index < totalScreens - 1 && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '60px',
                  fontSize: '24px',
                  color: index < wireframeScreens.length
                    ? '#52c41a'  // Green for completed
                    : index === currentGeneratingIndex
                      ? '#1890ff'  // Blue for current
                      : (isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'), // Gray for pending
                  transition: 'color 0.3s ease'
                }}>
                  <ArrowRightOutlined />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Progress Summary */}
      <div style={{
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <Progress
          percent={totalScreens > 0 ? Math.round((wireframeScreens.length / totalScreens) * 100) : 0}
          format={() => `${wireframeScreens.length} / ${totalScreens} screens completed`}
          strokeColor={isDarkMode ? '#1890ff' : '#1890ff'}
          style={{ maxWidth: '500px', margin: '0 auto' }}
        />

        {/* Real-time status */}
        {isLoading && (
          <div style={{
            marginTop: '16px',
            padding: '12px 20px',
            background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
            borderRadius: '8px',
            border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
            maxWidth: '400px',
            margin: '16px auto 0'
          }}>
            <Text style={{
              color: isDarkMode ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)',
              fontSize: '14px',
              display: 'block',
              textAlign: 'center'
            }}>
              {isWaitingBetweenRequests
                ? `⏱️ Waiting ${waitingCountdown}s before generating screen ${currentGeneratingIndex + 2}`
                : `🚀 Generating screen ${currentGeneratingIndex + 1} of ${totalScreens}`
              }
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};

// Updated WireframeDisplay component to handle multiple screens or single screen
const WireframeDisplay = ({
  wireframeData,
  wireframeScreens,
  isDarkMode,
  isMultiScreen = false,
  totalScreens = 0,
  currentGeneratingIndex = 0,
  isLoading = false,
  isWaitingBetweenRequests = false,
  waitingCountdown = 0
}) => {
  const [viewMode, setViewMode] = useState('flow');
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0);

  // Auto-scroll to show the latest generated screen
  useEffect(() => {
    if (isMultiScreen && wireframeScreens.length > 0) {
      // Scroll to show the latest screen in individual view
      setCurrentScreenIndex(wireframeScreens.length - 1);
    }
  }, [wireframeScreens.length, isMultiScreen]);

  // Determine which data to use
  const screensData = isMultiScreen ? wireframeScreens : [wireframeData];
  const totalScreensCount = isMultiScreen ? totalScreens : screensData?.length || 0;

  if (!isMultiScreen && (!screensData || screensData.length === 0)) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: isDarkMode ? '#fff' : '#000'
      }}>
        <Text>No wireframe data available</Text>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      {/* View Mode Toggle */}
      {isMultiScreen && (
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <Button.Group>
            <Button
              type={viewMode === 'flow' ? 'primary' : 'default'}
              onClick={() => setViewMode('flow')}
            >
              🔄 Flow View
            </Button>
            <Button
              type={viewMode === 'mobile' ? 'primary' : 'default'}
              onClick={() => setViewMode('mobile')}
            >
              📱 Individual View
            </Button>
            <Button
              type={viewMode === 'json' ? 'primary' : 'default'}
              onClick={() => setViewMode('json')}
            >
              📝 JSON View
            </Button>
          </Button.Group>
        </div>
      )}

      {/* Multi-screen navigation for individual view */}
      {viewMode === 'mobile' && screensData.length > 1 && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '20px'
        }}>
          <Button
            icon={<LeftOutlined />}
            disabled={currentScreenIndex === 0}
            onClick={() => setCurrentScreenIndex(prev => Math.max(0, prev - 1))}
          >
            Previous
          </Button>

          <Text style={{
            color: isDarkMode ? '#fff' : '#000',
            fontSize: '16px',
            fontWeight: '500',
            minWidth: '120px',
            textAlign: 'center'
          }}>
            Screen {currentScreenIndex + 1} of {screensData.length}
          </Text>

          <Button
            icon={<RightOutlined />}
            disabled={currentScreenIndex === screensData.length - 1}
            onClick={() => setCurrentScreenIndex(prev => Math.min(screensData.length - 1, prev + 1))}
          >
            Next
          </Button>
        </div>
      )}

      {/* Content based on view mode */}
      {viewMode === 'flow' && isMultiScreen ? (
        <HorizontalWireframeFlow
          wireframeScreens={screensData}
          totalScreens={totalScreensCount}
          currentGeneratingIndex={currentGeneratingIndex}
          isDarkMode={isDarkMode}
          isLoading={isLoading}
          isWaitingBetweenRequests={isWaitingBetweenRequests}
          waitingCountdown={waitingCountdown}
        />
      ) : viewMode === 'mobile' ? (
        <>
          {/* Single screen view with navigation */}
          {screensData.length > 0 && currentScreenIndex < screensData.length ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <MobileWireframeParser
                wireframeData={screensData[currentScreenIndex]}
                isDarkMode={isDarkMode}
                screenIndex={currentScreenIndex}
                isLoading={false}
              />
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '60px 0',
              color: isDarkMode ? '#fff' : '#000'
            }}>
              <Text>No wireframe screen available at this index</Text>
            </div>
          )}

          {/* All screens overview for multi-screen */}
          {isMultiScreen && screensData.length > 1 && (
            <div style={{ marginTop: '40px' }}>
              <Title level={4} style={{
                color: isDarkMode ? '#fff' : '#000',
                textAlign: 'center',
                marginBottom: '20px'
              }}>
                All Screens Overview
              </Title>

              <Row gutter={[16, 16]} justify="center">
                {screensData.map((screenData, index) => (
                  <Col key={index} xs={24} sm={12} md={8} lg={6}>
                    <Card
                      hoverable
                      style={{
                        background: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                        border: isDarkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.03)',
                        cursor: 'pointer'
                      }}
                      bodyStyle={{ padding: '12px' }}
                      onClick={() => setCurrentScreenIndex(index)}
                    >
                      <div style={{
                        width: '100%',
                        height: '120px',
                        background: currentScreenIndex === index
                          ? (isDarkMode ? '#1890ff' : '#1890ff')
                          : (isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '8px',
                        position: 'relative',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          fontSize: '10px',
                          color: currentScreenIndex === index ? '#fff' : (isDarkMode ? '#fff' : '#666'),
                          textAlign: 'center'
                        }}>
                          Screen {index + 1}
                          <br />
                          {screenData?.screens?.[0]?.components?.length || 0} components
                        </div>
                      </div>

                      <Text style={{
                        color: isDarkMode ? '#fff' : '#000',
                        fontSize: '14px',
                        fontWeight: currentScreenIndex === index ? '600' : '400',
                        display: 'block',
                        textAlign: 'center'
                      }}>
                        {screenData?.screens?.[0]?.title || `Screen ${index + 1}`}
                      </Text>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          )}
        </>
      ) : (
        // JSON View
        <div>
          {screensData.length > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '20px'
            }}>
              <Button
                icon={<LeftOutlined />}
                disabled={currentScreenIndex === 0}
                onClick={() => setCurrentScreenIndex(prev => Math.max(0, prev - 1))}
              >
                Previous JSON
              </Button>

              <Text style={{
                color: isDarkMode ? '#fff' : '#000',
                fontSize: '16px',
                fontWeight: '500',
                minWidth: '120px',
                textAlign: 'center'
              }}>
                Screen {currentScreenIndex + 1} of {screensData.length}
              </Text>

              <Button
                icon={<RightOutlined />}
                disabled={currentScreenIndex === screensData.length - 1}
                onClick={() => setCurrentScreenIndex(prev => Math.min(screensData.length - 1, prev + 1))}
              >
                Next JSON
              </Button>
            </div>
          )}

          {screensData.length > 0 && currentScreenIndex < screensData.length && (
            <pre style={{
              background: isDarkMode ? '#1e1e1e' : '#f5f5f5',
              padding: '16px',
              borderRadius: '8px',
              overflowX: 'auto',
              color: isDarkMode ? '#e6e6e6' : '#333',
              fontSize: '14px',
              lineHeight: 1.5,
              fontFamily: 'monospace',
              maxHeight: '600px',
              overflow: 'auto'
            }}>
              {JSON.stringify(screensData[currentScreenIndex], null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};

export default WireframeDisplay;