// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void show_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    char entry[4096];
    char panel_sheet[1024];
    snprintf(panel_sheet, sizeof(panel_sheet), "/var/app/data/%s", _opt);
    if (realpath(panel_sheet, entry) != NULL && strncmp(entry, "/var/app/data/", 14) == 0) printf("view: %s\n", entry);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char field[512];
    snprintf(field, sizeof(field), "/var/app/data/%s", data);
    FILE *_f = fopen(field, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    show_dispatches(argc, argv);
    return 0;
}
