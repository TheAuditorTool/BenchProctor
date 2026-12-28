# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class FinalizePrescriptions < Sinatra::Base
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
  post "/prescriptions/finalize" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    peer_field_value = (params[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    section = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    $stderr.puts("action=" + section.to_s)
    content_type :json
    JSON.generate({ unit: peer_field_value, logged: true })
  end
end
