// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void price_shifts(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("region: %s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    char *_p = malloc(strlen(user_input) + 1);
    if (_p == NULL) return;
    strcpy(_p, user_input);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) goto entry;
    printf("%zu\n", strlen(_p));
    entry:
    free(_p);
}

int main(int argc, char **argv)
{
    price_shifts(argc, argv);
    return 0;
}
