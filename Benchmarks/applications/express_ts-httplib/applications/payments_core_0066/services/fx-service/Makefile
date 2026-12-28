CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lxml2 -pthread
SOURCES = build_schedule.cpp export_config.cpp fx_convert.cpp load_digest.cpp server_main.cpp validate_report.cpp validate_schedule.cpp validate_summary.cpp
TARGET  = fx_convert

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
