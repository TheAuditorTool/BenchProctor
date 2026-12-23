CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp archive_bundle.cpp archive_window.cpp export_ledger.cpp export_report.cpp format_dispute.cpp mandate_register.cpp reconcile_checkpoint.cpp server_main.cpp summarize_bundle.cpp
TARGET  = mandate_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
