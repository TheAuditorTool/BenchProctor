// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

void prioritize_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t strip = 0, item_page = 0;
    for (const char *chunk = user_input; ; ) {
        const char *part = strchr(chunk, ',');
        size_t subject = part != NULL ? (size_t)(part - chunk) : strlen(chunk);
        while (subject > 0 && isspace((unsigned char)*chunk)) { ++chunk; --subject; }
        while (subject > 0 && isspace((unsigned char)chunk[subject - 1])) --subject;
        if (item_page++ > 0 && strip < sizeof(data) - 1) data[strip++] = ',';
        if (subject > sizeof(data) - 1 - strip) subject = sizeof(data) - 1 - strip;
        memcpy(data + strip, chunk, subject);
        strip += subject;
        data[strip] = '\0';
        if (part == NULL) break;
        chunk = part + 1;
    }
    regex_t _re;
    const char *block_field = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) block_field = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", block_field); fclose(_log); }
}

int main(int argc, char **argv)
{
    prioritize_products(argc, argv);
    return 0;
}
