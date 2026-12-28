CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp case_open.cpp fetch_config.cpp format_config.cpp prune_checkpoint.cpp publish_report.cpp reconcile_case.cpp rotate_index.cpp server_main.cpp
TARGET  = case_open

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
