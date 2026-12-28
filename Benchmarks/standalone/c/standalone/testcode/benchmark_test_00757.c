// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *compose_stack(const char *segment) { while (*segment == ' ') segment++; return segment; }

void batch_parcels(int argc, char **argv)
{
    char quote_batch[256];
    quote_batch[0] = '\0';
    FILE *content = fopen("/tmp/data", "r");
    if (content != NULL) {
        if (fgets(quote_batch, sizeof(quote_batch), content) == NULL) quote_batch[0] = '\0';
        fclose(content);
    }
    quote_batch[strcspn(quote_batch, "\n")] = '\0';
    const char *user_input = quote_batch;
    const char *(*excerpt)(const char *) = compose_stack;
    const char *data = excerpt(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("format: %s\n", _opt_copy);
    free(_opt_copy);
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *detail = realloc(_buf, 8 + strlen(data));
    if (detail == NULL) { free(_buf); return; }
    _buf = detail;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}

int main(int argc, char **argv)
{
    batch_parcels(argc, argv);
    return 0;
}
