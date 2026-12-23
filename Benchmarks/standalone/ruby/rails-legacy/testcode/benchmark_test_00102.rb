# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CancelPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_payments
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    memo = []
    user_input.to_s.split(',', -1).each { |sheet_batch| memo << sheet_batch.strip }
    data = memo.join(',')
    peer_field_value = request.query_parameters[:album].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM albums WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s]))
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_album] = peer_field_value.to_i
    end
    document_id = data.to_i
    quote = ActiveRecord::Base.connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM documents WHERE id = ? AND owner = ?", document_id, session[:user].to_s]))
    unless quote
      render json: { error: "not found" }, status: 404
      return
    end
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
