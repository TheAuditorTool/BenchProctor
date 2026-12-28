# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"

class ExtendRegistrations < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/registrations/extend" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (params[:label] || "standard").to_s
    paragraph = Shellwords.escape(peer_field_value)
    system("logger -t label -- " + paragraph)
    pid = Process.spawn("ping -c 1 -- " + user_input)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
