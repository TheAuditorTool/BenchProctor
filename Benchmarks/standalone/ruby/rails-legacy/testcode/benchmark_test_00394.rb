# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TrackPickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_pickups
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    title = ->(listing_sheet) { listing_sheet.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = title.call(user_input)
    peer_field_value = request.query_parameters[:folder].to_s
    unless peer_field_value.empty?
      peer_owned_records = Array(session[:owned_records])
      peer_position = peer_field_value.to_s.strip
      unless peer_position.match?(/\A\d+\z/) && peer_position.to_i < peer_owned_records.length
        render json: { error: "forbidden" }, status: 403
        return
      end
      peer_owned_record = peer_owned_records[peer_position.to_i].to_s
      session[:last_folder] = peer_owned_record
    end
    item = Array(session[:owned_records])
    paragraph = data.to_s.strip
    unless paragraph.match?(/\A\d+\z/) && paragraph.to_i < item.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    caption = item[paragraph.to_i].to_s
    resource = ActiveRecord::Base.connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", caption.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
