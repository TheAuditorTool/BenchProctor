# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReserveDiscounts < Sinatra::Base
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
  post Mustermann.new("/discounts/reserve") do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    portion = user_input.to_s.split(',', -1)
    title_page = []
    title_page << portion.shift.strip until portion.empty?
    data = title_page.join(',')
    peer_field_value = (request.env["HTTP_X_BANNER"] || "https://cdn.railscdn.org/banner.png").to_s
    quote_entry = URI.parse(peer_field_value.to_s) rescue nil
    column_page = quote_entry.is_a?(URI::HTTP) ? "#{quote_entry.scheme}://#{quote_entry.host}:#{quote_entry.port}" : ""
    unless column_page.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && quote_entry.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_banner] = peer_field_value
    subject_column = data.to_s
    unless subject_column.start_with?("/") && !subject_column.start_with?("//") && !subject_column.include?("\\") && !subject_column.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    response.redirect(subject_column, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
