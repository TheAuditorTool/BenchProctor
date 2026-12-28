// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void finalize_donations(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing sort order %s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    size_t _size = strlen(user_input) + 1;
    char *_p = malloc(_size);
    if (_p == NULL) return;
    memcpy(_p, user_input, _size);
    size_t _keep = strcspn(_p, ";");
    if (_keep == 0) { free(_p); return; }
    char *quote = realloc(_p, _keep);
    if (quote == NULL) { free(_p); return; }
    fwrite(quote, 1, _keep, stdout);
    putchar('\n');
    free(quote);
}

int main(int argc, char **argv)
{
    finalize_donations(argc, argv);
    return 0;
}
