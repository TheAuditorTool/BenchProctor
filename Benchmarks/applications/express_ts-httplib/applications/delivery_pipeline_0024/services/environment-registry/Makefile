CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -pthread
SOURCES = annotate_policy.cpp environment_register.cpp export_approval.cpp normalize_window.cpp render_approval.cpp render_window.cpp server_main.cpp verify_snapshot.cpp
TARGET  = environment_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
