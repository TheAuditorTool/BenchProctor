# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_rentals
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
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
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ? AND owner = ?", "archive", data.to_i, session[:user].to_s])) }
    render json: { archived: archived }
  end
end
