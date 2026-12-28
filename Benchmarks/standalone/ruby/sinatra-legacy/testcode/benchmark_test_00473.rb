# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ConfirmPlans < Sinatra::Base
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
  post "/plans/confirm" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    peer_field_value = request.env["HTTP_X_ATTACHMENT"].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_attachment] = peer_checked_path
    end
    fragment = "/var/app/data/" + File.basename(data)
    File.delete(fragment)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
