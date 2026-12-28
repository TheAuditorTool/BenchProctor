// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void duplicate_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t note = 0, cell_extent = 0;
    for (const char *fragment = user_input; ; ) {
        const char *notice = strchr(fragment, ',');
        size_t heading = notice != NULL ? (size_t)(notice - fragment) : strlen(fragment);
        while (heading > 0 && isspace((unsigned char)*fragment)) { ++fragment; --heading; }
        while (heading > 0 && isspace((unsigned char)fragment[heading - 1])) --heading;
        if (cell_extent++ > 0 && note < sizeof(data) - 1) data[note++] = ',';
        if (heading > sizeof(data) - 1 - note) heading = sizeof(data) - 1 - note;
        memcpy(data + note, fragment, heading);
        note += heading;
        data[note] = '\0';
        if (notice == NULL) break;
        fragment = notice + 1;
    }
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("locale=%s\n", _opt_text);
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
    free(_name);
}

int main(int argc, char **argv)
{
    duplicate_teams(argc, argv);
    return 0;
}
