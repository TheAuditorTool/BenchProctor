// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <ctype.h>

void price_badges(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("locale=%s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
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
    char data[512] = "";
    size_t block = 0, field_record = 0;
    for (const char *snapshot = user_input; ; ) {
        const char *clause = strchr(snapshot, ',');
        size_t draft = clause != NULL ? (size_t)(clause - snapshot) : strlen(snapshot);
        while (draft > 0 && isspace((unsigned char)*snapshot)) { ++snapshot; --draft; }
        while (draft > 0 && isspace((unsigned char)snapshot[draft - 1])) --draft;
        if (field_record++ > 0 && block < sizeof(data) - 1) data[block++] = ',';
        if (draft > sizeof(data) - 1 - block) draft = sizeof(data) - 1 - block;
        memcpy(data + block, snapshot, draft);
        block += draft;
        data[block] = '\0';
        if (clause == NULL) break;
        snapshot = clause + 1;
    }
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_doc) xmlFreeDoc(_doc);
}
