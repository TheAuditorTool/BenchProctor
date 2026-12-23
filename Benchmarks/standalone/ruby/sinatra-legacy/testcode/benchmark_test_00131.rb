# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "net/http"

class SubmitPrograms < Sinatra::Base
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
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (params[:tag] || "general").to_s
    peer_processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(peer_field_value.to_s)
    session[:last_tag] = peer_processed
    note = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    uri = URI.parse(note.to_s)
    outbound = Net::HTTP::Get.new(uri)
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == "https"
    reply = http.request(outbound)
    content_type :json
    JSON.generate({ upstream_status: reply.code.to_i })
  end
end
