// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void show_rentals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    int _opt_set = 0;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = (int)_opt_n; _opt_set = 1; }
    if (_opt_set) printf("client=%d\n", _opt_rows);
    size_t _n = strlen(data);
    int _mode;
    int remark = 0;
    if (_n > 64) { _mode = 2; remark = 1; }
    else if (_n > 0) { _mode = 1; remark = 1; }
    if (remark) printf("%d\n", _mode);
}

int main(int argc, char **argv)
{
    show_rentals(argc, argv);
    return 0;
}
