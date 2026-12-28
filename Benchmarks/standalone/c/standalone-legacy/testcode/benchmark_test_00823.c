// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>

void cancel_bids(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("region: %s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    xmlTextReaderPtr _reader = xmlReaderForMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_reader != NULL) {
        while (xmlTextReaderRead(_reader) == 1) {
            if (xmlTextReaderNodeType(_reader) == 10) break;
            const unsigned char *_text = xmlTextReaderConstValue(_reader);
            if (_text != NULL) fputs((const char *)_text, stdout);
        }
        xmlFreeTextReader(_reader);
    }
}

int main(int argc, char **argv)
{
    cancel_bids(argc, argv);
    return 0;
}
