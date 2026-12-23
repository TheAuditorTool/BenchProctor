// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void submit_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t field = strlen(data);
    while (field > 0 && (data[field - 1] == ' ' || data[field - 1] == '\t')) data[--field] = '\0';
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("locale=%s\n", _opt_owner);
    free(_opt_owner);
    size_t _size = strlen(data) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, data, _size);
    size_t _keep = strcspn(_p, ";");
    char *element_column = realloc(_p, _keep);
    if (element_column == NULL) { free(_p); return; }
    fwrite(element_column, 1, _keep, stdout);
    putchar('\n');
    free(element_column);
}
