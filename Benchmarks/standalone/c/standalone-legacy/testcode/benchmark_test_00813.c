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
#include <regex.h>

static const char *present_record(const char *sentence) { while (*sentence == ' ') sentence++; return sentence; }

void schedule_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *(*section_entry)(const char *) = present_record;
    const char *data = section_entry(user_input);
    regex_t _re;
    const char *sample = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 \"%'()./=[_~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) sample = data;
        regfree(&_re);
    }
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", sample);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}
