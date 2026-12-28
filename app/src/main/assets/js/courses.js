/* OCTUNO — taalregister. Een nieuwe cursus levert een eigen configuratie,
 * lessen en presentatiegegevens. De app, rivierkaart en engine zijn gedeeld.
 */
(function(root){
    "use strict";
    const italianConfig=root.riverConfig;
    const englishConfig={
        language:"en",passPercent:70,lessonsPerCheckpoint:5,
        rivers:italianConfig.rivers.map(r=>({
            ...r,
            // Eigen Engelse lesplannen per rivier, met stabiele les-ID's.
            description:{
                basic:"Leg de basis voor jouw Engelse taalavontuur.",
                holiday:"Leer Engels voor reizen en vakanties.",
                work:"Leer Engels voor jouw werk.",
                leisure:"Praat in het Engels over hobby's en interesses."
            }[r.id],
            lessonIds:root.OctunoEnglishLessons.filter(l=>l.category===r.id).map(l=>l.id)
        }))
    };
    root.OctunoCourses={
        it:{
            id:"it",name:"Italiaans",nativeName:"Italiano",welcome:"Benvenuto!",
            worldClass:"world-italian",flag:"assets/flags/it.png",
            logo:"assets/worlds/italian/logoitalian.png",mascot:"assets/branding/octuno.png",description:"65 lessen in vier rivieren",
            config:italianConfig,lessons:root.lessons.filter(l=>l.id&&l.id!=="it-final-exam"),
            partial:false
        },
        en:{
            id:"en",name:"Engels",nativeName:"English",welcome:"Welcome!",
            worldClass:"world-english",flag:"assets/flags/en.png",
            logo:"assets/worlds/english/logoenglish.png",mascot:"assets/worlds/english/octuno.png",description:"65 lessen in vier rivieren",
            config:englishConfig,lessons:root.OctunoEnglishLessons,
            partial:false
        }
    };
})(window);
