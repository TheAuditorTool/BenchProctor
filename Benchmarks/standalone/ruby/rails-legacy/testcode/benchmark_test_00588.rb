# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class ReassignPositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_positions
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reassign_positions"]))).to_s
    fragment = user_input.split(',')
    data = fragment.join(' ')
    peer_field_value = (request.query_parameters[:banner] || "https://cdn.railscdn.org/banner.png").to_s
    peer_target_uri = URI.parse(peer_field_value.to_s) rescue nil
    peer_origin = peer_target_uri.is_a?(URI::HTTP) ? "#{peer_target_uri.scheme}://#{peer_target_uri.host}:#{peer_target_uri.port}" : ""
    unless peer_origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && peer_target_uri.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_banner] = peer_field_value
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(data.to_s).host, 8125) }
    render json: { sent: sent }
  end

  def store_reassign_positions
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reassign_positions", params[:draft].to_s]))
    render json: { saved: true }
  end
end
