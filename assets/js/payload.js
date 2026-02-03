// Netflix Hunter Payload - Educational Purpose Only
// This script collects browser and device information

(function() {
    'use strict';

    // Initialize data collector
    const DataCollector = {
        // Get browser information
        getBrowserInfo() {
            const ua = navigator.userAgent;
            let browserName = 'Unknown';
            let browserVersion = 'Unknown';

            // Detect browser
            if (ua.indexOf('Firefox') > -1) {
                browserName = 'Firefox';
                browserVersion = ua.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown';
            } else if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edg') === -1) {
                browserName = 'Chrome';
                browserVersion = ua.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown';
            } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
                browserName = 'Safari';
                browserVersion = ua.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown';
            } else if (ua.indexOf('Edg') > -1) {
                browserName = 'Edge';
                browserVersion = ua.match(/Edg\/([0-9.]+)/)?.[1] || 'Unknown';
            } else if (ua.indexOf('Opera') > -1 || ua.indexOf('OPR') > -1) {
                browserName = 'Opera';
                browserVersion = ua.match(/(?:Opera|OPR)\/([0-9.]+)/)?.[1] || 'Unknown';
            }

            return {
                name: browserName,
                version: browserVersion,
                userAgent: ua,
                language: navigator.language,
                languages: navigator.languages,
                cookieEnabled: navigator.cookieEnabled,
                doNotTrack: navigator.doNotTrack,
                onLine: navigator.onLine
            };
        },

        // Get device information
        getDeviceInfo() {
            const ua = navigator.userAgent;
            let deviceType = 'Desktop';
            let os = 'Unknown';

            // Detect device type
            if (/mobile/i.test(ua)) deviceType = 'Mobile';
            else if (/tablet|ipad/i.test(ua)) deviceType = 'Tablet';

            // Detect OS
            if (ua.indexOf('Win') > -1) os = 'Windows';
            else if (ua.indexOf('Mac') > -1) os = 'MacOS';
            else if (ua.indexOf('Linux') > -1) os = 'Linux';
            else if (ua.indexOf('Android') > -1) os = 'Android';
            else if (ua.indexOf('iOS') > -1 || ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) os = 'iOS';

            return {
                type: deviceType,
                os: os,
                platform: navigator.platform,
                vendor: navigator.vendor,
                maxTouchPoints: navigator.maxTouchPoints,
                hardwareConcurrency: navigator.hardwareConcurrency || 'Unknown',
                deviceMemory: navigator.deviceMemory || 'Unknown'
            };
        },

        // Get screen information
        getScreenInfo() {
            return {
                width: screen.width,
                height: screen.height,
                availWidth: screen.availWidth,
                availHeight: screen.availHeight,
                colorDepth: screen.colorDepth,
                pixelDepth: screen.pixelDepth,
                orientation: screen.orientation?.type || 'Unknown'
            };
        },

        // Get network information
        getNetworkInfo() {
            const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            if (connection) {
                return {
                    effectiveType: connection.effectiveType,
                    downlink: connection.downlink,
                    rtt: connection.rtt,
                    saveData: connection.saveData
                };
            }
            return { status: 'Not available' };
        },

        // Get timezone and locale
        getTimeInfo() {
            const now = new Date();
            return {
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                timezoneOffset: now.getTimezoneOffset(),
                locale: navigator.language,
                timestamp: now.toISOString(),
                localTime: now.toLocaleString()
            };
        },

        // Get battery info (if available)
        async getBatteryInfo() {
            if ('getBattery' in navigator) {
                try {
                    const battery = await navigator.getBattery();
                    return {
                        level: Math.round(battery.level * 100) + '%',
                        charging: battery.charging,
                        chargingTime: battery.chargingTime,
                        dischargingTime: battery.dischargingTime
                    };
                } catch (e) {
                    return { status: 'Not available' };
                }
            }
            return { status: 'Not supported' };
        },

        // Get all information
        async getAllInfo() {
            return {
                browser: this.getBrowserInfo(),
                device: this.getDeviceInfo(),
                screen: this.getScreenInfo(),
                network: this.getNetworkInfo(),
                time: this.getTimeInfo(),
                battery: await this.getBatteryInfo(),
                referrer: document.referrer || 'Direct',
                currentUrl: window.location.href
            };
        }
    };

    // Make DataCollector globally available
    window.DataCollector = DataCollector;

    // Log on page load (for debugging)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        DataCollector.getAllInfo().then(info => {
            console.log('Device & Browser Info:', info);
        });
    }
})();