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

static xmlParserInputPtr convert_unit(const char *caption, const char *block_field, xmlParserCtxtPtr content) { (void)caption; (void)block_field; (void)content; return NULL; }

void plan_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t draft_item = 0, piece_leaf = 0;
    for (const char *piece_tile = user_input; ; ) {
        const char *row_line = strchr(piece_tile, ',');
        size_t element_card = row_line != NULL ? (size_t)(row_line - piece_tile) : strlen(piece_tile);
        while (element_card > 0 && isspace((unsigned char)*piece_tile)) { ++piece_tile; --element_card; }
        while (element_card > 0 && isspace((unsigned char)piece_tile[element_card - 1])) --element_card;
        if (piece_leaf++ > 0 && draft_item < sizeof(data) - 1) data[draft_item++] = ',';
        if (element_card > sizeof(data) - 1 - draft_item) element_card = sizeof(data) - 1 - draft_item;
        memcpy(data + draft_item, piece_tile, element_card);
        draft_item += element_card;
        data[draft_item] = '\0';
        if (row_line == NULL) break;
        piece_tile = row_line + 1;
    }
    xmlSetExternalEntityLoader(convert_unit);
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_doc) xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    plan_jobs(argc, argv);
    return 0;
}
