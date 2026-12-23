# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RescheduleRatings < Sinatra::Base
  enable :sessions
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
  post "/ratings/reschedule" do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    peer_field_value = (request.env["HTTP_X_ATTACHMENT"] || "readme.md").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    session[:last_attachment] = File.file?(peer_checked_path)
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    File.write("/var/uploads/" + data, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
