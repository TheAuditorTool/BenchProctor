CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp build_receipt.cpp build_schedule.cpp collect_report.cpp format_config.cpp httplib_impl.cpp reconcile_config.cpp retention_sweep.cpp server_main.cpp summarize_config.cpp validate_window.cpp
TARGET  = retention_sweep

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
