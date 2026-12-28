// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t notice = 0, excerpt_page = 0;
    for (const char *content = user_input; ; ) {
        const char *fragment = strchr(content, ',');
        size_t note = fragment != NULL ? (size_t)(fragment - content) : strlen(content);
        while (note > 0 && isspace((unsigned char)*content)) { ++content; --note; }
        while (note > 0 && isspace((unsigned char)content[note - 1])) --note;
        if (excerpt_page++ > 0 && notice < sizeof(data) - 1) data[notice++] = ',';
        if (note > sizeof(data) - 1 - notice) note = sizeof(data) - 1 - notice;
        memcpy(data + notice, content, note);
        notice += note;
        data[notice] = '\0';
        if (fragment == NULL) break;
        content = fragment + 1;
    }
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("locale=%s\n", _opt_text);
    char _name[16] = "";
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}

int main(int argc, char **argv)
{
    reopen_contacts(argc, argv);
    return 0;
}
