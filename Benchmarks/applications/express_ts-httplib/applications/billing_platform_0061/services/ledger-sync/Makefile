CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp audit_policy.cpp enrich_invoice.cpp ledger_post.cpp render_batch.cpp render_header.cpp rotate_batch.cpp rotate_header.cpp server_main.cpp summarize_ledger.cpp
TARGET  = ledger_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
