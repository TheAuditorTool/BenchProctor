# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "redis"

class CloseInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_installments
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    peer_field_value = request.headers["X-Folder"].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM folders WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s]))
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    element = Array(session[:owned_records])
    sheet_block = data.to_s.strip
    unless sheet_block.match?(/\A\d+\z/) && sheet_block.to_i < element.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    item = element[sheet_block.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + item.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { report: report["body"] }
  end
end
