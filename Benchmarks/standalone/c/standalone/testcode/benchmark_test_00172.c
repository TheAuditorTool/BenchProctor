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

void resume_vehicles(int argc, char **argv)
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
    size_t sample = 0, record_tile = 0;
    for (const char *clause = user_input; ; ) {
        const char *draft = strchr(clause, ',');
        size_t block = draft != NULL ? (size_t)(draft - clause) : strlen(clause);
        while (block > 0 && isspace((unsigned char)*clause)) { ++clause; --block; }
        while (block > 0 && isspace((unsigned char)clause[block - 1])) --block;
        if (record_tile++ > 0 && sample < sizeof(data) - 1) data[sample++] = ',';
        if (block > sizeof(data) - 1 - sample) block = sizeof(data) - 1 - sample;
        memcpy(data + sample, clause, block);
        sample += block;
        data[sample] = '\0';
        if (draft == NULL) break;
        clause = draft + 1;
    }
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc) xmlFreeDoc(_doc);
}
