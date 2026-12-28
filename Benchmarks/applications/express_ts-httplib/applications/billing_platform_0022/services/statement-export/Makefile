CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_summary.cpp app_db.cpp audit_window.cpp enrich_snapshot.cpp format_summary.cpp load_checkpoint.cpp server_main.cpp statement_build.cpp verify_statement.cpp
TARGET  = statement_build

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
