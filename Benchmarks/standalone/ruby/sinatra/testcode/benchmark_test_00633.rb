# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UnlockInvoices < Sinatra::Base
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
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = (request.env["HTTP_X_BANNER"] || "https://cdn.railscdn.org/banner.png").to_s
    subject = URI.parse(peer_field_value.to_s) rescue nil
    cell_entry = subject.is_a?(URI::HTTP) ? "#{subject.scheme}://#{subject.host}:#{subject.port}" : ""
    unless cell_entry.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && subject.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_banner] = peer_field_value
    paragraph = data.to_s
    unless paragraph.start_with?("/") && !paragraph.start_with?("//") && !paragraph.include?("\\") && !paragraph.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Location"] = paragraph
    halt 302
  end
end
