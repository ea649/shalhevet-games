// להוספת תחנה חדשה: show:true ועזרים בתוך folders. לכל חומר: שם + מזהה תבנית המותג בקנבה
const DATA = {
 "stations": [
  {
   "n": 1,
   "name": "ניהול עצמי",
   "color": "#BDCC32",
   "show": true,
   "folders": [
    {
     "key": "a-b",
     "tab": "א–ב",
     "items": [
      {
       "name": "מתארגנים לשיעור",
       "ea": "EAHfMeLoNtU"
      },
      {
       "name": "מטרת השיעור",
       "ea": "EAHfMRkzIA8"
      },
      {
       "name": "מטרת השיעור, לשון נקבה",
       "ea": "EAHfMWpOhRA"
      },
      {
       "name": "כרטיס יציאה רפלקטיבי לשולחן",
       "ea": "EAHe6oOZaGY"
      }
     ]
    },
    {
     "key": "g-d",
     "tab": "ג–ד",
     "look": "many",
     "items": [
      {
       "name": "סיימתי! שלט קיר לבנים",
       "ea": "EAHfMi3Ej7Y"
      },
      {
       "name": "סיימתי! שלט קיר לבנות",
       "ea": "EAHfMgG3yDc"
      },
      {
       "name": "סיימתי! כרטיס שולחן לבנים",
       "ea": "EAHfMtfVmII"
      },
      {
       "name": "סיימתי! כרטיס שולחן לבנות",
       "ea": "EAHfMooQmEw"
      },
      {
       "name": "רצועת שלבי השיעור",
       "ea": "EAHfMamZF-U"
      },
      {
       "name": "תפריט \"נתקעתי\" לבנים",
       "ea": "EAHfMg-PcvM"
      },
      {
       "name": "תפריט \"נתקעתי\" לבנות",
       "ea": "EAHfMlibYV0"
      }
     ]
    },
    {
     "key": "h-v",
     "tab": "ה–ו",
     "look": "tall four",
     "items": [
      {
       "name": "פלייליסט שבועי",
       "ea": "EAHfMtWl0eo"
      },
      {
       "name": "לוח בחירה",
       "ea": "EAHfMtF74pc"
      },
      {
       "name": "תפריט \"נתקעתי\" לבנים",
       "ea": "EAHfMg-PcvM"
      },
      {
       "name": "תפריט \"נתקעתי\" לבנות",
       "ea": "EAHfMlibYV0"
      }
     ]
    }
   ]
  },
  {
   "n": 2,
   "name": "עבודת צוות",
   "color": "#EE2F62",
   "show": false,
   "folders": []
  },
  {
   "n": 3,
   "name": "מתמודדים",
   "color": "#FDB916",
   "show": false,
   "folders": []
  },
  {
   "n": 4,
   "name": "יוזמה ומנהיגות",
   "color": "#AA479A",
   "show": false,
   "folders": []
  }
 ],
 "tools": [
  {
   "name": "מפת שיעור א–ב",
   "text": "בונים את תחנות השיעור ומקרינים אותן בכיתה",
   "open": "פתיחת מפת שיעור א–ב",
   "href": "../lesson-map-a/",
   "img": "img/tool-map-ab-3.webp"
  },
  {
   "name": "מפת שיעור ג–ו",
   "text": "כרטיס כניסה, תחנות וכרטיס יציאה במסך אחד",
   "open": "פתיחת מפת שיעור ג–ו",
   "href": "../entry-card/",
   "img": "img/tool-map-gv.png"
  },
  {
   "name": "טבלת משימות לשיעור א–ב",
   "text": "כל קבוצה רואה מה היא עושה בכל תחנה, עם טיימר ומד רעש",
   "open": "פתיחת טבלת המשימות",
   "href": "../stations-table/",
   "img": "img/tool-table.png"
  },
  {
   "name": "שיעור גמיש – כיתה א'",
   "text": "הילדים בוחרים תחנה וכותבים את שמם אחרי שסיימו",
   "open": "פתיחת שיעור גמיש",
   "href": "../flexible-lesson-a/",
   "img": "img/tool-flexible.png"
  }
 ],
 "hebrew": [
  {
   "key": "a",
   "tab": "א'",
   "parts": [
    {
     "title": "דפי קריאה",
     "items": [
      {
       "name": "מיניקומיקס – קמץ ופתח",
       "ea": "EAG7361AI4E"
      },
      {
       "name": "מיניקומיקס – צירה וסגול",
       "ea": "EAG-wsx_T6s"
      },
      {
       "name": "מיניקומיקס – חיריק",
       "ea": "EAG-worw-Sc"
      },
      {
       "name": "מיניקומיקס – חולם",
       "ea": "EAG-wm2mf08"
      },
      {
       "name": "מיניקומיקס – שורוק וקובוץ",
       "ea": "EAG-wpzVLo8"
      }
     ]
    },
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים א–ב",
       "ea": "EAG8beysfws"
      }
     ]
    }
   ]
  },
  {
   "key": "b",
   "tab": "ב'",
   "parts": [
    {
     "title": "דפי קריאה",
     "look": "tall",
     "items": [
      {
       "name": "פָּרָשַׁת בְּרֵאשִׁית",
       "ea": "EAHYGLRHrgI"
      },
      {
       "name": "גֶּשֶׁם בָּא",
       "ea": "EAHXC6vJVZA"
      },
      {
       "name": "אֲדוֹן הַסְּלִיחוֹת",
       "ea": "EAHWG9okhTQ"
      },
      {
       "name": "חֹדֶשׁ אֱלוּל",
       "ea": "EAHWGpKesJI"
      },
      {
       "name": "רָחֵל אִמֵּנוּ",
       "ea": "EAHWGhJ27uw"
      }
     ]
    },
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים א–ב",
       "ea": "EAG8beysfws"
      },
      {
       "name": "קוביית מילות שאלה",
       "ea": "EAG-wd8pWjs"
      }
     ]
    }
   ]
  },
  {
   "key": "g",
   "tab": "ג'",
   "parts": [
    {
     "title": "דפי קריאה",
     "look": "tall",
     "items": [
      {
       "name": "רָחֵל אִמֵּנוּ",
       "ea": "EAHWG768r6A"
      },
      {
       "name": "העולם דרך העיניים: מהי אינטליגנציה מרחבית?",
       "ea": "EAG-wvNQbXg"
      },
      {
       "name": "הָאִטִּיּוּת – מַעֲלָה?",
       "ea": "EAG-wvvNNbM"
      },
      {
       "name": "חַיַּת הַכִּיס הֲכִי מֻכֶּרֶת בָּעוֹלָם",
       "ea": "EAG-wmuS-qE"
      },
      {
       "name": "למי יש את חכמת הטבע?",
       "ea": "EAG-wi_UDJo"
      },
      {
       "name": "לָמָּה קוֹרְאִים לְבֵית הַסֵּפֶר שֶׁלָּנוּ \"שַׁלְהָבוֹת חַבָּ\"ד\"?",
       "ea": "EAG734K37a8"
      },
      {
       "name": "הָאוֹצָר שֶׁל אַבָּא יוּדָן",
       "ea": "EAG731Y2oyU"
      }
     ]
    },
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים ג'",
       "ea": "EAG8bQ51KFQ"
      },
      {
       "name": "קוביית מילות שאלה",
       "ea": "EAG-wd8pWjs"
      },
      {
       "name": "מאגר תכונות אופי",
       "ea": "EAHdFiqUJdo"
      }
     ]
    }
   ]
  },
  {
   "key": "d",
   "tab": "ד'",
   "parts": [
    {
     "title": "דפי קריאה",
     "look": "tall",
     "items": [
      {
       "name": "גרפיטי",
       "ea": "EAG8a4d4F9s"
      },
      {
       "name": "זמן מסך",
       "ea": "EAG8a55jDt8"
      },
      {
       "name": "תוף שלא הכרתם",
       "ea": "EAG8a1SWd4M"
      },
      {
       "name": "עזרה בעת צרה",
       "ea": "EAG8axc2P30"
      },
      {
       "name": "כיצד מחקה התוכי בני אדם?",
       "ea": "EAG8a8D7Q9k"
      },
      {
       "name": "כיצד נולד המזון הקפוא?",
       "ea": "EAG8a_osqHw"
      },
      {
       "name": "שחייה – הפעילות שהופכת את הגוף למכונה חכמה",
       "ea": "EAG-wrbFZNU"
      },
      {
       "name": "האילן שגילה את הסוד",
       "ea": "EAG-wklGa5o"
      },
      {
       "name": "הסבא משפולי",
       "ea": "EAG-wuh8icA"
      }
     ]
    },
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים ד'",
       "ea": "EAG8bfa5OGo"
      },
      {
       "name": "קוביית מילות שאלה",
       "ea": "EAG-wd8pWjs"
      },
      {
       "name": "מאגר תכונות אופי",
       "ea": "EAHdFiqUJdo"
      },
      {
       "name": "רביעיית מילות קישור – קלפים",
       "ea": "EAG-wbC9mVI"
      },
      {
       "name": "רביעיית מילות קישור – הוראות",
       "ea": "EAG-wglf0IY"
      }
     ]
    }
   ]
  },
  {
   "key": "h",
   "tab": "ה'",
   "parts": [
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "פלייליסט לשיעור עברית",
       "ea": "EAHe6qNH0Eg"
      },
      {
       "name": "כרטיסיות עבודה למרכזון",
       "ea": "EAG-woSlwxY"
      },
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים ה–ו",
       "ea": "EAG8bZlxHbA"
      },
      {
       "name": "רביעיית מילות קישור – קלפים",
       "ea": "EAG-wbC9mVI"
      },
      {
       "name": "רביעיית מילות קישור – הוראות",
       "ea": "EAG-wglf0IY"
      }
     ]
    }
   ]
  },
  {
   "key": "v",
   "tab": "ו'",
   "parts": [
    {
     "title": "משימות",
     "look": "wide",
     "items": [
      {
       "name": "כרטיסיות עבודה למרכזון",
       "ea": "EAG-woSlwxY"
      },
      {
       "name": "מילים חדשות",
       "ea": "EAG8bcR2TrA",
       "note": "מאגר משימות. כל מורה בוחרת את מה שמתאים לכיתה שלה"
      }
     ]
    },
    {
     "title": "משחקים ועזרים",
     "look": "wide",
     "items": [
      {
       "name": "משחק אוצר מילים ה–ו",
       "ea": "EAG8bZlxHbA"
      },
      {
       "name": "רביעיית מילות קישור – קלפים",
       "ea": "EAG-wbC9mVI"
      },
      {
       "name": "רביעיית מילות קישור – הוראות",
       "ea": "EAG-wglf0IY"
      }
     ]
    }
   ]
  }
 ]
};
