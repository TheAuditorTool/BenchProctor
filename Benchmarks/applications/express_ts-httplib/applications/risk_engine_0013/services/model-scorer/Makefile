CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = annotate_case.cpp annotate_index.cpp app_db.cpp collect_schedule.cpp format_summary.cpp httplib_impl.cpp model_apply.cpp publish_window.cpp server_main.cpp summarize_report.cpp verify_header.cpp
TARGET  = model_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
