# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class HoldVehicles < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    phrase = { payload: user_input.to_s }
    data = phrase.fetch(:payload)
    peer_field_value = (params[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    heading_column = URI.parse(peer_field_value.to_s) rescue nil
    caption = heading_column.is_a?(URI::HTTP) ? "#{heading_column.scheme}://#{heading_column.host}:#{heading_column.port}" : ""
    unless caption.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && heading_column.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_manual] = peer_field_value
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    content_type :html
    page
  end
end
