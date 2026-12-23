// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <ctype.h>

void pin_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t sample = 0, notice_record = 0;
    for (const char *sentence = user_input; ; ) {
        const char *paragraph = strchr(sentence, ',');
        size_t part = paragraph != NULL ? (size_t)(paragraph - sentence) : strlen(sentence);
        while (part > 0 && isspace((unsigned char)*sentence)) { ++sentence; --part; }
        while (part > 0 && isspace((unsigned char)sentence[part - 1])) --part;
        if (notice_record++ > 0 && sample < sizeof(data) - 1) data[sample++] = ',';
        if (part > sizeof(data) - 1 - sample) part = sizeof(data) - 1 - sample;
        memcpy(data + sample, sentence, part);
        sample += part;
        data[sample] = '\0';
        if (paragraph == NULL) break;
        sentence = paragraph + 1;
    }
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", data);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}
