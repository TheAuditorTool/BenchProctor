# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DetailAppointments < Sinatra::Base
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
  post "/appointments/detail" do
    user_input = params[:q].to_s
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    remark = URI.parse(peer_field_value.to_s) rescue nil
    snapshot_entry = remark.is_a?(URI::HTTP) ? "#{remark.scheme}://#{remark.host}:#{remark.port}" : ""
    unless snapshot_entry.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && remark.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_logo] = peer_field_value
    response.redirect(user_input, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
