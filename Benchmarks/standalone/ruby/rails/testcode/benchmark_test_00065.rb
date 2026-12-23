# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchSurveysController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_surveys
    user_input = request.headers["Authorization"].to_s
    data, = user_input.to_s.partition("\0")
    peer_field_value = request.headers["X-Folder"].to_s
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
    unless session[:role].to_s == "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    resource = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", data.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
