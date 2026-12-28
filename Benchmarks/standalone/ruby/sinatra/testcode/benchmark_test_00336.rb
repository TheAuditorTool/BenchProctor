# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class PlanForecasts < Sinatra::Base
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
  post Mustermann.new("/forecasts/plan") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    sheet = { payload: user_input.to_s }
    data = sheet.fetch(:payload)
    peer_field_value = (params[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    chunk_block = URI.parse(peer_field_value.to_s) rescue nil
    remark = chunk_block.is_a?(URI::HTTP) ? "#{chunk_block.scheme}://#{chunk_block.host}:#{chunk_block.port}" : ""
    unless remark.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && chunk_block.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_manual] = peer_field_value
    column_batch = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    item_batch = column_batch.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(item_batch.to_s) + "\">"
    content_type :html
    page
  end
end
