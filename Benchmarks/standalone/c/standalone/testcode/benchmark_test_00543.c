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

void settle_leases(int argc, char **argv)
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
    size_t content = 0, card_piece = 0;
    for (const char *caption = user_input; ; ) {
        const char *panel = strchr(caption, ',');
        size_t excerpt = panel != NULL ? (size_t)(panel - caption) : strlen(caption);
        while (excerpt > 0 && isspace((unsigned char)*caption)) { ++caption; --excerpt; }
        while (excerpt > 0 && isspace((unsigned char)caption[excerpt - 1])) --excerpt;
        if (card_piece++ > 0 && content < sizeof(data) - 1) data[content++] = ',';
        if (excerpt > sizeof(data) - 1 - content) excerpt = sizeof(data) - 1 - content;
        memcpy(data + content, caption, excerpt);
        content += excerpt;
        data[content] = '\0';
        if (panel == NULL) break;
        caption = panel + 1;
    }
    xmlDocPtr _doc = xmlReadMemory(data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NOENT);
    if (_doc) xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    settle_leases(argc, argv);
    return 0;
}
