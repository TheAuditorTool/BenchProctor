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

static const char *present_leaf(const char *chunk) { while (*chunk == ' ') chunk++; return chunk; }

void cancel_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*extent_record)(const char *) = present_leaf;
    const char *data = extent_record(user_input);
    regex_t _re;
    const char *memo = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 \"%'()./=[_~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) memo = data;
        regfree(&_re);
    }
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "user[@name='%s']/email", memo);
    xmlNodePtr _root = xmlDocGetRootElement(_doc);
    xmlXPathObjectPtr _xo = _root != NULL ? xmlXPathNodeEval(_root, (const unsigned char *)_expr, _xpc) : NULL;
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    cancel_branches(argc, argv);
    return 0;
}
