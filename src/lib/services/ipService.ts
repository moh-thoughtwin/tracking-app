export interface IPLocation {
  ip: string;
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
  region?: string;
}

// export async function getIPLocation(ipAddress: string): Promise<IPLocation> {
//   console.log("Ip address of user>>>", ipAddress);
//   try {
//     const response = await fetch(`https://ipapi.co/${ipAddress}/json/`);
//     const data = await response.json();

//     console.log("location data>>>>>", data);

//     if (data.error) {
//       console.warn("IP API error → using fallback:", data.reason);
//       return {
//          ip: ipAddress,
//         latitude: 22.7196,
//         longitude: 75.8577,
//         city: "Indore",
//         country: "India",
//         region: "MP",
//       };
//     }

//     return {
//       ip: ipAddress,
//       latitude: data.latitude || 0,
//       longitude: data.longitude || 0,
//       city: data.city,
//       country: data.country_name,
//       region: data.region,
//     };
//   } catch (error) {
//     console.error('Error fetching IP location:', error);
//     return {
//       ip: ipAddress,
//       latitude: 22.7196,
//       longitude: 75.8577,
//       city: "Indore",
//       country: "India",
//       region: "MP",
//     };
//   }
// }

export async function getIPLocation(ipAddress: string): Promise<IPLocation> {
  console.log("Ip address of user>>>", ipAddress);

  try {
    const response = await fetch(`https://ipwho.is/${ipAddress}`);
    const data = await response.json();

    console.log("location data>>>>>", data);

    if (!data.success) {
      console.warn("IP API error → using fallback:", data.message);
      return {
        ip: ipAddress,
        latitude: 22.7196,
        longitude: 75.8577,
        city: "Indore",
        country: "India",
        region: "MP",
      };
    }

    return {
      ip: ipAddress,
      latitude: data.latitude,
      longitude: data.longitude,
      city: data.city,
      country: data.country,
      region: data.region,
    };

  } catch (error) {
    console.error("Error fetching IP location:", error);

    return {
      ip: ipAddress,
      latitude: 22.7196,
      longitude: 75.8577,
      city: "Indore", 
      country: "India",
      region: "MP",
    };
  }
}


export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const cfConnectingIP = request.headers.get('cf-connecting-ip');

   const ip = forwarded?.split(',')[0].trim()
    || realIP
    || cfConnectingIP
    || 'unknown';

  // If IP is localhost in IPv6 or IPv4, return your default test IP
  if (ip === '::1' || ip === '127.0.0.1' || ip === 'unknown') {
    return '106.222.216.26'; // test IP
  }

  return ip;
}

