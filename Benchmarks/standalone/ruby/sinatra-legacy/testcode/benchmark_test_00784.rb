# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PauseEnrollments < Sinatra::Base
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
  post "/enrollments/pause" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    part = []
    user_input.to_s.split(',', -1).each { |row_piece| part << row_piece.strip }
    data = part.join(',')
    peer_field_value = (params[:theme] || "light").to_s
    response.set_cookie("__Host-theme", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    Rack::Utils.set_cookie_header!(response.headers, "session", { value: data, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
