# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PublishLocations < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    excerpt = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless excerpt.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_label] = peer_field_value
    unless %w[ls cat date whoami].include?(user_input.to_s)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    pid = Process.spawn(user_input.to_s)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
