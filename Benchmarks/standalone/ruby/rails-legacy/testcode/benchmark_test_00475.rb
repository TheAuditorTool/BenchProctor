# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_segments
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:finalize_segments"]))).to_s
    section = { "value" => user_input }
    data = section.fetch("value", "")
    peer_field_value = request.query_parameters[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_archived] = !peer_field_value.empty?
    excerpt_row = Array(session[:owned_records])
    record = data.to_s.strip
    unless record.match?(/\A\d+\z/) && record.to_i < excerpt_row.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    panel_stack = excerpt_row[record.to_i].to_s
    archived = ActiveRecord::Base.connection.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", panel_stack.to_i]))
    render json: { archived: archived }
  end

  def store_finalize_segments
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:finalize_segments", params[:draft].to_s]))
    render json: { saved: true }
  end
end
