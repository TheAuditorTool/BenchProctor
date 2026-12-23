# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DetailVisitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_visits
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    card = user_input.to_s.split(',', -1)
    portion_strip = []
    portion_strip << card.shift.strip until card.empty?
    data = portion_strip.join(',')
    peer_field_value = request.query_parameters[:folder].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.with_connection { |peer_conn| peer_conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM folders WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s])) }
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    unless session[:role].to_s == "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", data.to_i]))
    render json: { removed: removed }
  end
end
