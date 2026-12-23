CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_report.cpp environment_register.cpp export_record.cpp fetch_summary.cpp prune_threshold.cpp reconcile_summary.cpp resolve_header.cpp server_main.cpp verify_canary.cpp
TARGET  = environment_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
