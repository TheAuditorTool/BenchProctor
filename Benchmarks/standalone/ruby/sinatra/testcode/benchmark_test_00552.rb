# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ScheduleCategories < Sinatra::Base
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
  post "/categories/schedule" do
    user_input = DB[:kv_cache].where(k: "draft:schedule_categories").get(:value).to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    caption = URI.parse(peer_field_value.to_s) rescue nil
    field_line = caption.is_a?(URI::HTTP) ? "#{caption.scheme}://#{caption.host}:#{caption.port}" : ""
    unless field_line.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && caption.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    response.redirect(data, 303)
    content_type :json
    JSON.generate({ status: "ok", logo: peer_field_value })
  end

  post "/categories/schedule/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:schedule_categories", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
