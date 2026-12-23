// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reassign_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t memo = strlen(data);
    while (memo > 0 && (data[memo - 1] == ' ' || data[memo - 1] == '\t')) data[--memo] = '\0';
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
    char *section_card = malloc(_keep + 1);
    if (section_card == NULL) { free(_p); return; }
    memcpy(section_card, _p, _keep);
    section_card[_keep] = '\0';
    free(_p);
    fwrite(section_card, 1, _keep, stdout);
    putchar('\n');
    free(section_card);
}
