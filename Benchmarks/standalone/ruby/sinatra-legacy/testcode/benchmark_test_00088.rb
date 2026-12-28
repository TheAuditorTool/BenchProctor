# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class MergeEnrollments < Sinatra::Base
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
  post "/enrollments/merge" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    outline_entry = user_input.to_s.split(',', -1)
    memo_stack = []
    memo_stack << outline_entry.shift.strip until outline_entry.empty?
    data = memo_stack.join(',')
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    snapshot_column = peer_field_value.to_s
    unless snapshot_column.start_with?("/") && !snapshot_column.start_with?("//") && !snapshot_column.include?("\\") && !snapshot_column.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = snapshot_column
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    headers["Location"] = data
    halt 302
  end
end
