// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void batch_estimates(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("region: %s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    char *entry = NULL;
    if (strchr(_p, ';') != NULL) { entry = _p; _p = NULL; }
    free(_p);
    free(entry);
}

int main(int argc, char **argv)
{
    batch_estimates(argc, argv);
    return 0;
}
