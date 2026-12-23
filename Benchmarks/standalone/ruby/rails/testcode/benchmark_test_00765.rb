# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestoreFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_fleets
    user_input = request.body.read
    data = user_input.gsub("\u0000", "")
    peer_field_value = request.headers["X-Archived"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    card = Array(session[:owned_records])
    note_strip = data.to_s.strip
    unless note_strip.match?(/\A\d+\z/) && note_strip.to_i < card.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    tile = card[note_strip.to_i].to_s
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", tile.to_i])) }
    render json: { archived: !peer_field_value.empty?, archived: archived }
  end
end
