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
#include <regex.h>

void assign_tickets(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *memo = fopen("/tmp/data", "r");
    if (memo != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), memo) == NULL) user_input_buf[0] = '\0';
        fclose(memo);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t paragraph_piece = 0, row = 0;
    for (const char *quote = user_input; ; ) {
        const char *topic = strchr(quote, ',');
        size_t sheet_batch = topic != NULL ? (size_t)(topic - quote) : strlen(quote);
        while (sheet_batch > 0 && isspace((unsigned char)*quote)) { ++quote; --sheet_batch; }
        while (sheet_batch > 0 && isspace((unsigned char)quote[sheet_batch - 1])) --sheet_batch;
        if (row++ > 0 && paragraph_piece < sizeof(data) - 1) data[paragraph_piece++] = ',';
        if (sheet_batch > sizeof(data) - 1 - paragraph_piece) sheet_batch = sizeof(data) - 1 - paragraph_piece;
        memcpy(data + paragraph_piece, quote, sheet_batch);
        paragraph_piece += sheet_batch;
        data[paragraph_piece] = '\0';
        if (topic == NULL) break;
        quote = topic + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 %._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("locale: %s\n", _opt_kept);
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", data);
    xmlXPathCompExprPtr _comp = xmlXPathCompile((const unsigned char *)_expr);
    xmlXPathObjectPtr _xo = _comp ? xmlXPathCompiledEval(_comp, _xpc) : NULL;
    if (_comp) xmlXPathFreeCompExpr(_comp);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    assign_tickets(argc, argv);
    return 0;
}
