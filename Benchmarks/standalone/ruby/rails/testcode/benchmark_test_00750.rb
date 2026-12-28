# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_leads
    user_input = request.headers["Authorization"].to_s
    summary = user_input.to_s.split(',', -1)
    summary_panel = []
    summary_panel << summary.shift.strip until summary.empty?
    data = summary_panel.join(',')
    peer_field_value = request.query_parameters[:album].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.with_connection { |portion| portion.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM albums WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s])) }
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_album] = peer_field_value.to_i
    end
    unless session[:role].to_s == "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", data.to_i]))
    render json: { removed: removed }
  end
end
