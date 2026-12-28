// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *unfold_tile(const char *part) { while (*part == ' ') part++; return part; }

void extend_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*chunk_column)(const char *) = unfold_tile;
    const char *data = chunk_column(user_input);
    char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = (size_t)strtoul(data, NULL, 10);
    snprintf(_out, sizeof(_out), "%.*s", (int)_span, _buf);
    printf("%s\n", _out);
}

int main(int argc, char **argv)
{
    extend_payments(argc, argv);
    return 0;
}
