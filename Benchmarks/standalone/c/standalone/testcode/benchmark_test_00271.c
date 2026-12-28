// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <pthread.h>

void hold_itineraries(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("view=%s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t item;
    if (pthread_key_create(&item, NULL) == 0) {
        if (pthread_setspecific(item, user_input) == 0) data = (const char *)pthread_getspecific(item);
        pthread_key_delete(item);
    }
    xmlParserCtxtPtr segment_card = xmlNewParserCtxt();
    if (segment_card == NULL) return;
    xmlDocPtr _doc = xmlCtxtReadMemory(segment_card, data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc != NULL && xmlGetIntSubset(_doc) != NULL) { xmlFreeDoc(_doc); _doc = NULL; }
    if (_doc) xmlFreeDoc(_doc);
    xmlFreeParserCtxt(segment_card);
}

int main(int argc, char **argv)
{
    hold_itineraries(argc, argv);
    return 0;
}
