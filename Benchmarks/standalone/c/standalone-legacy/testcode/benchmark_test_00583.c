// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void split_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("locale=%s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(data, (int)strlen(data));
    if (_xd != NULL && xmlGetIntSubset(_xd) != NULL) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    split_contracts(argc, argv);
    return 0;
}
